extends Node

var player: CharacterBody3D
var ghosts := {}
var send_at := 0.0
var peer: ENetMultiplayerPeer

func setup(body: CharacterBody3D) -> void:
	player = body

func host(port := 7777) -> void:
	peer = ENetMultiplayerPeer.new()
	var err := peer.create_server(port, 8)
	multiplayer.multiplayer_peer = peer
	print("NET HOST err=%d port=%d" % [err, port])
	multiplayer.peer_connected.connect(func(id: int) -> void: print("NET PEER %d" % id))
	multiplayer.peer_disconnected.connect(func(id: int) -> void: drop(id))

func join(ip: String, port := 7777) -> void:
	peer = ENetMultiplayerPeer.new()
	var err := peer.create_client(ip, port)
	multiplayer.multiplayer_peer = peer
	print("NET JOIN err=%d ip=%s port=%d" % [err, ip, port])
	multiplayer.connected_to_server.connect(func() -> void: print("NET CONNECTED id=%d" % multiplayer.get_unique_id()))
	multiplayer.connection_failed.connect(func() -> void: print("NET FAILED"))

func _process(delta: float) -> void:
	if peer == null or player == null:
		return
	if multiplayer.get_peers().is_empty():
		return
	send_at -= delta
	if send_at > 0.0:
		return
	send_at = 0.05
	state.rpc(player.global_position, player.rotation.y, player.pitch, player.ads)

@rpc("any_peer", "unreliable_ordered", "call_remote")
func state(position: Vector3, yaw: float, pitch: float, ads: float) -> void:
	var id := multiplayer.get_remote_sender_id()
	var ghost: Node3D = ghosts.get(id)
	if ghost == null:
		ghost = Node3D.new()
		var body := MeshInstance3D.new()
		var capsule := CapsuleMesh.new()
		capsule.radius = 0.34
		capsule.height = 1.8
		body.mesh = capsule
		body.position.y = 0.9
		var material := StandardMaterial3D.new()
		material.albedo_color = Color(0.35, 0.62, 0.95)
		body.material_override = material
		ghost.add_child(body)
		add_child(ghost)
		ghosts[id] = ghost
		print("NET GHOST %d" % id)
	ghost.global_position = ghost.global_position.lerp(position, 0.5)
	ghost.rotation.y = yaw

func drop(id: int) -> void:
	var ghost: Node3D = ghosts.get(id)
	if ghost:
		ghost.queue_free()
		ghosts.erase(id)

func close() -> void:
	if peer:
		peer.close()
		peer = null
		multiplayer.multiplayer_peer = null
