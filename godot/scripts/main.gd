extends Node3D

const PLAYER := preload("res://scripts/player.gd")
const BOT := preload("res://scripts/bot.gd")
const MAP := preload("res://scripts/map.gd")
const TARGET := preload("res://scripts/target.gd")
const CROSSHAIR := preload("res://scripts/crosshair.gd")
const NET := preload("res://scripts/net.gd")
const RTC := preload("res://scripts/webrtc_net.gd")
const MODEL := preload("res://scripts/model_util.gd")
const WEAPON_FILE := "res://data/vandal.json"

var player: CharacterBody3D
var bots: Array[Node] = []
var crosshair: Control
var ammo_label: Label
var stats_label: Label
var hp_label: Label
var score_label: Label
var clock_label: Label
var smoke_root: Node3D
var smoke_meshes := {}
var heads := 0
var bot_kills := 0
var player_deaths := 0
var time_left := 300.0

func _ready() -> void:
	build_world()
	var builder = MAP.new()
	add_child(builder)
	var spawns: Array = builder.build()
	smoke_root = Node3D.new()
	add_child(smoke_root)
	build_player(spawns)
	build_targets()
	build_bots(spawns)
	build_hud()
	start_net()
	if OS.get_cmdline_user_args().has("--check"):
		run_check.call_deferred()

func start_net() -> void:
	var args := OS.get_cmdline_user_args()
	if args.has("--webrtc-host") or args.has("--webrtc-join"):
		var rtc = RTC.new()
		add_child(rtc)
		rtc.call("setup", player)
		if args.has("--webrtc-host"):
			rtc.call("create", args[args.find("--webrtc-host") + 1])
		else:
			rtc.call("join", args[args.find("--webrtc-join") + 1])
		return
	if not args.has("--host") and not args.has("--join"):
		return
	var link = NET.new()
	add_child(link)
	link.call("setup", player)
	if args.has("--host"):
		link.call("host")
	else:
		var at := args.find("--join")
		var ip := args[at + 1] if at >= 0 and at + 1 < args.size() else "127.0.0.1"
		link.call("join", ip)

func build_world() -> void:
	var env := Environment.new()
	env.background_mode = Environment.BG_SKY
	var sky := Sky.new()
	sky.sky_material = ProceduralSkyMaterial.new()
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	env.ambient_light_energy = 0.22
	env.tonemap_mode = Environment.TONE_MAPPER_ACES
	env.tonemap_exposure = 0.62
	env.fog_enabled = false
	var world_env := WorldEnvironment.new()
	world_env.environment = env
	add_child(world_env)
	var sun := DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-52, -38, 0)
	sun.light_energy = 0.7
	sun.shadow_enabled = true
	add_child(sun)

func build_player(spawns: Array) -> void:
	var weapon = JSON.parse_string(FileAccess.get_file_as_string(WEAPON_FILE))
	if weapon == null:
		push_error("Không đọc được " + WEAPON_FILE)
		weapon = {}
	player = PLAYER.new()
	player.call("setup", weapon, spawns)
	player.position = spawns[0]
	add_child(player)
	player.stats.connect(update_stats)
	player.health_changed.connect(update_health)
	player.died.connect(on_player_died)

func build_targets() -> void:
	for index in 4:
		var body := StaticBody3D.new()
		body.set_script(TARGET)
		var mesh := MeshInstance3D.new()
		var capsule := CapsuleMesh.new()
		capsule.radius = 0.34
		capsule.height = 1.8
		mesh.mesh = capsule
		mesh.position.y = 0.9
		body.add_child(mesh)
		var shape := CollisionShape3D.new()
		var capsule_shape := CapsuleShape3D.new()
		capsule_shape.radius = 0.34
		capsule_shape.height = 1.8
		shape.shape = capsule_shape
		shape.position.y = 0.9
		body.add_child(shape)
		body.position = Vector3(-6.0 + index * 4.0, 0, -12.0)
		add_child(body)
		body.call("setup", mesh)

func build_bots(spawns: Array) -> void:
	var avatars := ["res://assets/models/jett__valorant.glb", "res://assets/models/neon__valorant.glb"]
	for index in 3:
		var bot := BOT.new()
		var avatar := MODEL.fit(avatars[index % 2], 1.8, 1)
		avatar.position.y = 0.9
		avatar.rotation.y = PI
		bot.add_child(avatar)
		var shape := CollisionShape3D.new()
		var capsule_shape := CapsuleShape3D.new()
		capsule_shape.radius = 0.34
		capsule_shape.height = 1.8
		shape.shape = capsule_shape
		shape.position.y = 0.9
		bot.add_child(shape)
		bot.position = spawns[3 + index % 3]
		add_child(bot)
		bot.call("setup", avatar, player, spawns, func() -> Array: return player.smokes, on_bot_killed)
		bots.append(bot)

func build_hud() -> void:
	var layer := CanvasLayer.new()
	add_child(layer)
	var root := Control.new()
	root.set_anchors_preset(Control.PRESET_FULL_RECT)
	root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	layer.add_child(root)
	crosshair = CROSSHAIR.new()
	crosshair.set_anchors_preset(Control.PRESET_FULL_RECT)
	crosshair.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(crosshair)
	score_label = label(root, Vector2(0, 18), 30, HORIZONTAL_ALIGNMENT_CENTER)
	clock_label = label(root, Vector2(0, 58), 22, HORIZONTAL_ALIGNMENT_CENTER)
	ammo_label = label(root, Vector2(28, 640), 32, HORIZONTAL_ALIGNMENT_LEFT)
	stats_label = label(root, Vector2(28, 682), 16, HORIZONTAL_ALIGNMENT_LEFT)
	hp_label = label(root, Vector2(28, 706), 26, HORIZONTAL_ALIGNMENT_LEFT)
	update_stats(int(player.ammo), int(player.reserve), 0, 0)
	update_health(int(player.hp))
	update_score()

func label(root: Control, at: Vector2, size_px: int, align: int) -> Label:
	var node := Label.new()
	node.position = at
	node.size = Vector2(1366, size_px + 8)
	node.horizontal_alignment = align
	node.add_theme_font_size_override("font_size", size_px)
	node.add_theme_color_override("font_color", Color(0.93, 1.0, 0.97))
	root.add_child(node)
	return node

func _process(delta: float) -> void:
	if player == null:
		return
	time_left = maxf(0.0, time_left - delta)
	clock_label.text = "%d:%02d" % [int(time_left) / 60, int(time_left) % 60]
	var spread := 6.0
	if player.velocity.length() > 0.6:
		spread += 3.0
	if player.flash > 0.0:
		spread += 2.5
	spread -= player.ads * 2.0
	crosshair.set("spread", spread)
	crosshair.queue_redraw()
	update_smokes(delta)

func update_smokes(delta: float) -> void:
	var alive := {}
	for index in player.smokes.size():
		var cloud: Dictionary = player.smokes[index]
		cloud.life -= delta
		if cloud.life <= 0.0:
			continue
		alive[index] = true
		var node: MeshInstance3D = smoke_meshes.get(index)
		if node == null:
			node = MeshInstance3D.new()
			var sphere := SphereMesh.new()
			sphere.radius = float(cloud.radius)
			sphere.height = float(cloud.radius) * 2.0
			node.mesh = sphere
			var material := StandardMaterial3D.new()
			material.albedo_color = Color(0.85, 0.95, 1.0, 0.55)
			material.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
			material.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
			node.material_override = material
			smoke_root.add_child(node)
			smoke_meshes[index] = node
		node.global_position = cloud.position
		node.scale = Vector3.ONE * clampf(float(cloud.life) / 0.6, 0.2, 1.0)
	var keep := []
	for index in player.smokes.size():
		if alive.has(index):
			keep.append(player.smokes[index])
	for index in smoke_meshes.keys():
		if not alive.has(index):
			smoke_meshes[index].queue_free()
			smoke_meshes.erase(index)
	player.smokes = keep

func update_stats(ammo: int, reserve: int, shots: int, hits: int) -> void:
	ammo_label.text = "%d / %d" % [ammo, reserve]
	stats_label.text = "BẮN %d · TRÚNG %d · ĐẦU %d" % [shots, hits, heads]

func update_health(hp: int) -> void:
	hp_label.text = "HP %d" % hp
	hp_label.add_theme_color_override("font_color", Color(1, 0.35, 0.3) if hp <= 35 else Color(0.93, 1.0, 0.97))

func update_score() -> void:
	score_label.text = "BẠN %d — %d BOT" % [bot_kills, player_deaths]

func report_hit(part: String, _damage: int) -> void:
	if part == "head":
		heads += 1
	update_stats(int(player.ammo), int(player.reserve), int(player.shots), int(player.hits))

func on_bot_killed(_part: String) -> void:
	bot_kills += 1
	update_score()

func on_player_died() -> void:
	player_deaths += 1
	update_score()

func run_check() -> void:
	await get_tree().physics_frame
	var failures: Array[String] = []
	for bot in bots:
		bot.process_mode = Node.PROCESS_MODE_DISABLED
	player.position = Vector3(2, 0.05, -4)
	player.rotation.y = 0.0
	player.pitch = atan2(0.9 - 1.63, 8.0)
	var t := 10.0
	for i in 25:
		t += 0.2
		player.try_fire(t)
	var data = JSON.parse_string(FileAccess.get_file_as_string(WEAPON_FILE))
	var cumulative: float = player.recoil_pitch / (PI / 180.0)
	var expected: float = PLAYER.sample(data.pitchCurve, 24)
	if player.shots != 25:
		failures.append("shots=%d" % player.shots)
	if player.ammo != 0:
		failures.append("ammo=%d" % player.ammo)
	if absf(cumulative - expected) > 0.2:
		failures.append("recoil=%.2f° expected %.2f°" % [cumulative, expected])
	if player.hits < 1:
		failures.append("hitscan missed every shot")
	if player.view == null:
		failures.append("viewmodel missing")
	var before: int = player.hp
	player.take_damage(30)
	if player.hp != before - 30:
		failures.append("damage=%d" % player.hp)
	player.hp = 100
	player.cooldowns[KEY_E] = 0.0
	player.use_ability(KEY_E)
	if player.velocity.length() < 10.0:
		failures.append("dash velocity=%.1f" % player.velocity.length())
	bots[0].process_mode = Node.PROCESS_MODE_INHERIT
	bots[0].call("take_hit", 400, "head")
	await get_tree().create_timer(0.2).timeout
	if bot_kills != 1:
		failures.append("bot kills=%d" % bot_kills)
	print("CHECK recoil=%.2f°/%.2f° hits=%d shots=%d hp=%d kills=%d dash=%.1f" % [cumulative, expected, player.hits, player.shots, player.hp, bot_kills, player.velocity.length()])
	if failures.is_empty():
		print("PASS godot slice: recoil, hitscan, bots, damage, dash, score")
		get_tree().quit(0)
	else:
		print("FAIL " + ", ".join(failures))
		get_tree().quit(1)
